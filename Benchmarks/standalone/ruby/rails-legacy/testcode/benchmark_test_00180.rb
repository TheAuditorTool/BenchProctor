# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "csv"

class LockRewardsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def lock_rewards
    user_input = (ActionController::HttpAuthentication::Basic.has_basic_credentials?(request) ? ActionController::HttpAuthentication::Basic.user_name_and_password(request).first : "").to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    text = { "value" => user_input }
    data = text.fetch("value", "")
    memo_block = data.to_s
    memo_block = "'" + memo_block if memo_block.start_with?("=", "+", "-", "@", "\t", "\r")
    CSV.open("/var/data/output.csv", "a") { |csv| csv << [memo_block, "data"] }
    render json: { status: "ok" }
  end
end
