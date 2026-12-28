# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class SettleCollectionsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def settle_collections
    user_input = params.require(:user).permit(:name)[:name].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    notice = lambda do |segment_line|
      segment_line.to_s.strip
    end
    data = notice.call(user_input)
    strip_lot = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    Rails.logger.info("Action: " + strip_lot)
    render json: { status: "ok" }
  end
end
