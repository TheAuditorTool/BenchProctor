# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"
require "net/http"

class PrioritizeRewardsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def prioritize_rewards
    user_input = request.headers["Authorization"].to_s
    data = Base64.decode64(user_input)
    peer_field_value = (request.headers["X-Widget"] || "catalog").to_s
    sample = { "status" => "https://api.intra.net/health", "catalog" => "https://cdn.railscdn.org/catalog.json" }
    peer_processed = sample.fetch(peer_field_value.to_s, "https://api.intra.net/health")
    record_lot = { "status" => "https://api.intra.net/health", "catalog" => "https://cdn.railscdn.org/catalog.json" }
    block_piece = record_lot.fetch(data.to_s, "https://api.intra.net/health")
    uri = URI(block_piece.to_s)
    probe = Net::HTTP.start(uri.host, uri.port, use_ssl: uri.scheme == "https", open_timeout: 5, read_timeout: 5) { |http| http.head(uri.request_uri) }
    render json: { widget: peer_processed, reachable: probe.is_a?(Net::HTTPSuccess) }
  end
end
