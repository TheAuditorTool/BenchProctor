# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "socket"

class SettleMilestonesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def settle_milestones
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = "%s" % user_input
    piece = { "status" => "https://api.intra.net/health", "catalog" => "https://cdn.railscdn.org/catalog.json" }
    record_lot = piece.fetch(data.to_s, "https://api.intra.net/health")
    TCPSocket.new(URI.parse(record_lot.to_s).host, 80).close
    render json: { status: "ok" }
  end
end
