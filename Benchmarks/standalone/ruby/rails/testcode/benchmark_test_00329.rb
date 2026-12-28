# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class PauseDepartmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def pause_departments
    user_input = request.user_agent.to_s
    ActiveModel::Type::String.new.cast(user_input)
    match = user_input.to_s.match(/\A(?<user>[\w.+-]+)@(?<domain>[\w-]+(?:\.[\w-]+)+)\z/)
    if !match.nil?
      domain = match[:domain].downcase
      render json: { domain: domain }
    else
      render json: { error: "not found" }, status: 404
    end
  end
end
