# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class DetailReturnsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def detail_returns
    user_input = request.query_parameters[:q].to_s
    unless user_input =~ /\A[a-zA-Z0-9 _.#~\-]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    File.write("/var/uploads/" + user_input, "data")
    render json: { status: "ok" }
  end
end
