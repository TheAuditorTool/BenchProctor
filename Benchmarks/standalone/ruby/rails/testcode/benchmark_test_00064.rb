# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class FinalizePatientsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def finalize_patients
    user_input = request.headers["X-Forwarded-Host"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    section = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = section["value"]
    profile = (JSON.parse(data.to_s) rescue {})["profile"]
    return render json: { error: "not found" }, status: 404 if profile.nil?
    email = profile.dig("contact", "email")
    render json: { email: email }
  end
end
