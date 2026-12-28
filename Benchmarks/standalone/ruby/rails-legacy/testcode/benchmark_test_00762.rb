# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "socket"

class LockBidsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def lock_bids
    user_input = request.referer.to_s
    ActiveModel::Type::String.new.cast(user_input)
    quote = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = quote["value"]
    peer_field_value = (request.query_parameters[:feed] || "status").to_s
    peer_destinations = { "status" => "https://api.intra.net/health", "catalog" => "https://cdn.railscdn.org/catalog.json" }
    peer_processed = peer_destinations.fetch(peer_field_value.to_s, "https://api.intra.net/health")
    TCPSocket.new(URI.parse(data.to_s).host, 80).close
    render json: { status: "ok", feed: peer_processed }
  end
end
