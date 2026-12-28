# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class UpdateBidsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def update_bids
    user_input = cookies[:session_token].to_s
    posting_unit = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = posting_unit["value"]
    JSON::Parser.new(data, create_additions: false).parse
    render json: { status: "ok" }
  end
end
