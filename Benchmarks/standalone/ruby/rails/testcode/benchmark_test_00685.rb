# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class SettlePeriodsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def settle_periods
    user_input = params[:id].to_s
    ActiveModel::Type::String.new.cast(user_input)
    slot_piece = lambda do |title_card|
      title_card.to_s.strip
    end
    data = slot_piece.call(user_input)
    peer_field_value = (request.headers["X-Sort"] || "name").to_s
    unless peer_field_value =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    strip_slip = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    RubyVM::InstructionSequence.compile(strip_slip.to_s).eval
    render json: { status: "ok", sort: peer_field_value }
  end
end
