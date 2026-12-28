# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class DetailPositionsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def detail_positions
    user_input = request.query_parameters[:q].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    chunk_stack = []
    user_input.to_s.split(',', -1).each { |note_item| chunk_stack << note_item.strip }
    data = chunk_stack.join(',')
    matches = User.order(Arel.sql(User.lease_connection.quote_column_name(data))).to_a
    render json: { matches: matches.size }
  end
end
