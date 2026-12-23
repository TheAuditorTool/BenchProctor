# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class MergeGuestsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def merge_guests
    user_input = (params[:item] || {})[:value].to_s
    ActiveModel::Type::String.new.cast(user_input)
    topic = { value: user_input.to_s }
    data = topic[:value]
    passage_lot = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    session[:data] = passage_lot.to_s
    render json: { status: "ok" }
  end
end
