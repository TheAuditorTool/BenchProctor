# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ReassignWarrantiesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reassign_warranties
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    data, = user_input.to_s.partition("\0")
    processed = data.gsub(/<script[^>]*>/i, "").gsub(/<\/script>/i, "")
    send_data("<div>" + processed + "</div>", type: "text/html", disposition: "inline")
  end
end
