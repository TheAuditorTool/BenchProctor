# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class ReconcileContractsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reconcile_contracts
    user_input = request.headers["Authorization"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    row = user_input.split(',')
    data = row.join(' ')
    profile = (JSON.parse(data.to_s) rescue {})["profile"]
    if !profile.nil?
      email = profile.dig("contact", "email")
      render json: { email: email }
    else
      render json: { error: "not found" }, status: 404
    end
  end
end
