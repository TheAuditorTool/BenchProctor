# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class ScheduleVenuesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def schedule_venues
    user_input = cookies[:session_token].to_s
    ActiveModel::Type::String.new.cast(user_input)
    reader = -> { user_input.to_s.strip }
    data = reader.call
    peer_field_value = (request.headers["X-Currency"] || "main").to_s
    excerpt = User.where(currency: peer_field_value).count
    session[:last_currency] = excerpt
    unless data =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    ActiveRecord::Base.with_connection { |conn| conn.execute("SELECT * FROM users ORDER BY #{data}") }
    render json: { status: "ok" }
  end
end
