# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class PublishShipmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def publish_shipments
    user_input = request.headers["Accept"].to_s
    data = user_input.to_s[0, 1_048_576]
    send_file("/var/app/data/" + data.to_s)
  end
end
