# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class SettleAllocationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def settle_allocations
    user_input = request.headers["Origin"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    snapshot = lambda do |caption_slip|
      caption_slip.to_s.strip
    end
    data = snapshot.call(user_input)
    peer_field_value = (request.query_parameters[:order] || "asc").to_s
    unless peer_field_value =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    detail_stack = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    eval(detail_stack)
    render json: { status: "ok", order: peer_field_value }
  end
end
