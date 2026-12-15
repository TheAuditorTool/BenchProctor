# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class PublishWorkordersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def publish_workorders
    user_input = request.headers["Accept"].to_s
    data, = user_input.to_s.partition("\0")
    unless %w[config.json index.html readme.md].include?(data.to_s)
      render json: { error: "forbidden" }, status: 403
      return
    end
    checked_path = data
    send_file(checked_path.to_s)
  end
end
