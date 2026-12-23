# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class ReserveFacilitiesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reserve_facilities
    user_input = (ActionController::HttpAuthentication::Basic.has_basic_credentials?(request) ? ActionController::HttpAuthentication::Basic.user_name_and_password(request).first : "").to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    tokens = user_input.split(',')
    data = tokens.join(' ')
    unless data =~ /\A[a-zA-Z0-9_.%]+/
      render json: { error: "invalid" }, status: 400
      return
    end
    record = `whois -- #{data}`
    render json: { record: record }
  end
end
