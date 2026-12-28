# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class RateDepositsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rate_deposits
    user_input = (ActionController::HttpAuthentication::Basic.has_basic_credentials?(request) ? ActionController::HttpAuthentication::Basic.user_name_and_password(request).first : "").to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    item = ->(listing_part) { listing_part.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = item.call(user_input)
    part_extent = Float(data, exception: false).to_s
    Object.new.instance_eval(part_extent.to_s)
    render json: { status: "ok" }
  end
end
