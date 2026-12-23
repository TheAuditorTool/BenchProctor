# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class ArchivePatientsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def archive_patients
    user_input = request.headers["Origin"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    peer_field_value = (request.headers["X-Unit"] || "metric").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9 _.\-]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    unless user_input =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    session[:data] = user_input.to_s
    render json: { status: "ok", unit: peer_field_value }
  end
end
