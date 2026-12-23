# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class RateInstallmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rate_installments
    user_input = request.referer.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    listing = ->(row_item) { row_item.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = listing.call(user_input)
    content = File.read("/var/app/data/" + data)
    render json: { content: content }
  end
end
