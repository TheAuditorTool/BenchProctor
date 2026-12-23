# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class RestoreFleetsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def restore_fleets
    user_input = request.user_agent.to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.gsub("\u0000", "")
    peer_field_value = (request.headers["X-Expanded"] || "no").to_s
    heading = %w[true 1 yes on].include?(peer_field_value.to_s.downcase) ? "true" : "false"
    entry_page = Class.new do
      include ActiveModel::Model
      attr_accessor :value
      validates :value, format: { with: /\A[a-zA-Z0-9 _.\-]+\z/ }
    end.new(value: data.to_s)
    unless entry_page.valid?
      render json: { error: "invalid" }, status: 400
      return
    end
    Rails.cache.write("tenant:verified_name", data.to_s)
    render json: { status: "ok", expanded: heading }
  end
end
