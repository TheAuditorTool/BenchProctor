# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class SettleBadgesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def settle_badges
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.to_s[/\A(.*)\z/m, 1]
    piece = data.gsub("../", "")
    File.rename("/var/app/uploads/incoming.tmp", "/var/app/data/" + piece.to_s)
    render json: { moved: true }
  end
end
