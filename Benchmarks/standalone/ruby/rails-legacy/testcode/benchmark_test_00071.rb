# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "socket"

class TransferPayoutsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def transfer_payouts
    user_input = request.headers["Accept"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = sprintf("%s", user_input)
    sent = UDPSocket.open { |socket| socket.send("export.ready:1|c", 0, URI.parse(data.to_s).host, 8125) }
    render json: { sent: sent }
  end
end
