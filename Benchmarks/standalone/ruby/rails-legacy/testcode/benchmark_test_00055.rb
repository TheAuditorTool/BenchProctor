# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "net/http"

class ListReviewsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def list_reviews
    user_input = (params[:variables] || {})[:input].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    fields = { "value" => user_input }
    data = fields.fetch("value", "")
    tile = { "status" => "https://api.intra.net/health", "catalog" => "https://cdn.railscdn.org/catalog.json" }
    page_card = tile.fetch(data.to_s, "https://api.intra.net/health")
    delivery = Net::HTTP.post(URI(page_card.to_s), { event: "export.ready" }.to_json, "Content-Type" => "application/json")
    render json: { delivered: delivery.code.to_i }
  end
end
