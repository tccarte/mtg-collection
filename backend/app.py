from flask import Flask, jsonify, request
from flask_cors import CORS
import json
import os
from datetime import datetime

app = Flask(__name__)
CORS(app)

DATA_FILE = 'data.json'

def read_data():
    """Read cards from JSON file"""
    if not os.path.exists(DATA_FILE):
        return []
    try:
        with open(DATA_FILE, 'r') as f:
            return json.load(f)
    except json.JSONDecodeError:
        return []

def write_data(cards):
    """Write cards to JSON file"""
    with open(DATA_FILE, 'w') as f:
        json.dump(cards, f, indent=2)

def get_next_id(cards):
    """Generate next ID for new card"""
    if not cards:
        return 1
    return max(card['id'] for card in cards) + 1

@app.route('/')
def index():
    """Health check endpoint"""
    return jsonify({
        'status': 'ok',
        'message': 'MTG Collection API is running'
    })

@app.route('/api/cards', methods=['GET'])
def get_cards():
    """Get all cards"""
    cards = read_data()
    return jsonify(cards)

@app.route('/api/cards/<int:card_id>', methods=['GET'])
def get_card(card_id):
    """Get a specific card by ID"""
    cards = read_data()
    card = next((c for c in cards if c['id'] == card_id), None)
    if card:
        return jsonify(card)
    return jsonify({'error': 'Card not found'}), 404

@app.route('/api/cards', methods=['POST'])
def create_card():
    """Create a new card"""
    cards = read_data()
    new_card = request.json

    # Validate required fields
    required_fields = ['name', 'set', 'typeLine', 'rarity', 'manaValue', 'colors', 'quantity', 'condition']
    for field in required_fields:
        if field not in new_card:
            return jsonify({'error': f'Missing required field: {field}'}), 400

    # Assign new ID
    new_card['id'] = get_next_id(cards)
    new_card['dateAdded'] = datetime.now().isoformat()

    cards.append(new_card)
    write_data(cards)

    return jsonify(new_card), 201

@app.route('/api/cards/<int:card_id>', methods=['PUT'])
def update_card(card_id):
    """Update an existing card"""
    cards = read_data()
    card_index = next((i for i, c in enumerate(cards) if c['id'] == card_id), None)

    if card_index is None:
        return jsonify({'error': 'Card not found'}), 404

    updated_card = request.json
    updated_card['id'] = card_id

    # Preserve dateAdded if it exists
    if 'dateAdded' in cards[card_index]:
        updated_card['dateAdded'] = cards[card_index]['dateAdded']

    cards[card_index] = updated_card
    write_data(cards)

    return jsonify(updated_card)

@app.route('/api/cards/<int:card_id>', methods=['DELETE'])
def delete_card(card_id):
    """Delete a card"""
    cards = read_data()
    card_index = next((i for i, c in enumerate(cards) if c['id'] == card_id), None)

    if card_index is None:
        return jsonify({'error': 'Card not found'}), 404

    deleted_card = cards.pop(card_index)
    write_data(cards)

    return jsonify({'message': 'Card deleted', 'card': deleted_card})

@app.route('/api/stats', methods=['GET'])
def get_stats():
    """Get collection statistics"""
    cards = read_data()

    if not cards:
        return jsonify({
            'total': 0,
            'avgManaCost': 0,
            'colorDistribution': {},
            'rarityDistribution': {}
        })

    # Calculate statistics
    total = len(cards)

    # Average mana cost
    mana_costs = [card.get('manaCost', 0) for card in cards]
    avg_mana = sum(mana_costs) / total if total > 0 else 0

    # Color distribution
    color_dist = {}
    for card in cards:
        colors = card.get('colors', [])
        for color in colors:
            color_dist[color] = color_dist.get(color, 0) + 1

    # Rarity distribution
    rarity_dist = {}
    for card in cards:
        rarity = card.get('rarity', 'Unknown')
        rarity_dist[rarity] = rarity_dist.get(rarity, 0) + 1

    return jsonify({
        'total': total,
        'avgManaCost': round(avg_mana, 2),
        'colorDistribution': color_dist,
        'rarityDistribution': rarity_dist
    })

if __name__ == '__main__':
    # Create data file with seed data if it doesn't exist
    if not os.path.exists(DATA_FILE):
        print("No data file found. Please run seed script or create data.json")

    app.run(debug=True, host='0.0.0.0', port=5000)
