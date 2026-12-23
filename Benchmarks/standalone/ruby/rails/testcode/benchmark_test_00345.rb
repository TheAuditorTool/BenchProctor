# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class AssignPeriodsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def assign_periods
    user_input = request.query_parameters[:q].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = user_input ? user_input : ''
    subject = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if subject.empty?
      render json: { error: "payload signing is not configured" }, status: 503
      return
    end
    page_batch, _, page = data.to_s.rpartition(".")
    block = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", subject, page_batch))
    unless !page_batch.empty? && page.bytesize == block.bytesize && OpenSSL.fixed_length_secure_compare(block, page)
      render json: { error: "payload signature mismatch" }, status: 403
      return
    end
    Marshal.load(page_batch)
    render json: { status: "ok" }
  end
end
