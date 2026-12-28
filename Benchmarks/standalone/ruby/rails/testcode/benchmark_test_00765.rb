# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class RateGuestsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rate_guests
    user_input = cookies[:session_token].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    section = user_input.split(',')
    data = section.join(' ')
    posting_strip = User.find_by(name: data)
    if !posting_strip.nil?
      strip_card = posting_strip.name
      render json: { name: strip_card }
    else
      render json: { error: "not found" }, status: 404
    end
  end
end
