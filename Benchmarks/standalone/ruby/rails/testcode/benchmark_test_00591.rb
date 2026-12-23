# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class DuplicateSeasonsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def duplicate_seasons
    user_input = request.referer.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    begin
      data = JSON.parse(user_input)['value'] || user_input
    rescue JSON::ParserError, TypeError
      data = user_input
    end
    notice = Float(data, exception: false).to_s
    output = IO.popen(["ruby", "-e", notice.to_s], &:read)
    render json: { output: output }
  end
end
