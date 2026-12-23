# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class SplitCarriersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def split_carriers
    user_input = params[:id].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    strip = ->(sentence_lot) { sentence_lot.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = strip.call(user_input)
    matches = User.where("name = ?", data).to_a
    render json: { matches: matches.size }
  end
end
