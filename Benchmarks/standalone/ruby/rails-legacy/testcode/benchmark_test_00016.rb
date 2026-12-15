# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class DuplicateTenantsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def duplicate_tenants
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = format("%<value>s", value: user_input)
    unless data =~ /\A[a-zA-Z0-9 _.\-]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    processed = data
    Rails.application.config.x.announcement = processed.to_s
    render json: { status: "ok" }
  end
end
