# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class UnlockReturnsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def unlock_returns
    user_input = cookies[:session_token].to_s
    ActiveModel::Type::String.new.cast(user_input)
    note = lambda do |field_unit|
      field_unit.to_s.strip
    end
    data = note.call(user_input)
    peer_field_value = (request.headers["X-Region"] || "main").to_s
    peer_found = User.where(region: peer_field_value).count
    ActiveRecord::Base.connection.execute("SELECT * FROM users WHERE id = '" + data + "'")
    render json: { status: "ok", region: peer_found }
  end
end
