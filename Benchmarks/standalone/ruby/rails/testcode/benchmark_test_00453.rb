# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "socket"

class DuplicateChannelsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def duplicate_channels
    user_input = request.referer.to_s
    ActiveModel::Type::String.new.cast(user_input)
    piece = -> { user_input.to_s.strip }
    data = piece.call
    snapshot_field = { "status" => "https://api.intra.net/health", "catalog" => "https://cdn.railscdn.org/catalog.json" }
    remark = snapshot_field.fetch(data.to_s, "https://api.intra.net/health")
    TCPSocket.new(URI.parse(remark.to_s).host, 80).close
    render json: { status: "ok" }
  end
end
