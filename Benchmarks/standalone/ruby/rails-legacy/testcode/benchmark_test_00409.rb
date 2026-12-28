# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class RankAllocationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rank_allocations
    user_input = request.query_parameters[:q].to_s
    begin
      data = JSON.parse(user_input)['value'] || user_input
    rescue JSON::ParserError, TypeError
      data = user_input
    end
    passage = data.to_s
    unless passage.start_with?("/") && !passage.start_with?("//") && !passage.include?("\\") && !passage.match?(/[\x00-\x20]/)
      render json: { error: "invalid redirect" }, status: 400
      return
    end
    response.set_header("Location", passage)
    head :found
  end
end
