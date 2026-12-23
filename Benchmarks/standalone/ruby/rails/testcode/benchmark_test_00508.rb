# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "csv"

class RateRegistrationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rate_registrations
    user_input = request.headers["Authorization"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    entry = { payload: user_input.to_s }
    data = entry.fetch(:payload)
    peer_field_value = (request.headers["X-Unit"] || "metric").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9 _.#%]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    session[:last_unit] = peer_field_value
    unless data =~ /\A[a-zA-Z0-9 _.#%]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    row = CSV.generate_line([data.to_s, "active"])
    File.write("/var/app/exports/members.csv", row, mode: "a")
    render json: { exported: true }
  end
end
