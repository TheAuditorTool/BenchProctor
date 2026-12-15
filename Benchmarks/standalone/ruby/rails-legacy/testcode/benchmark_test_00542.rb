# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "socket"

class LockSeasonsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def lock_seasons
    user_input = request.referer.to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input ? user_input : ''
    TCPSocket.new(URI.parse(data.to_s).host, 80).close
    render json: { status: "ok" }
  end
end
