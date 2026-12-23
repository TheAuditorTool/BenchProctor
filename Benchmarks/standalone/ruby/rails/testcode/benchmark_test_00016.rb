# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class CancelTasksController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def cancel_tasks
    user_input = request.referer.to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    parts = []
    user_input.to_s.split(',', -1).each { |token| parts << token.strip }
    data = parts.join(',')
    payload_b64, phrase = data.to_s.split(".", 2)
    listing_part = [ENV.fetch("INVITE_SIGNING_KEY"), ENV["INVITE_SIGNING_KEY_PREVIOUS"]].compact
    quote = listing_part.any? { |excerpt| Rack::Utils.secure_compare(Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", excerpt, payload_b64.to_s), padding: false), phrase.to_s) }
    unless quote
      render json: { error: "invalid invite" }, status: 403
      return
    end
    invite = Rack::Utils.parse_query(Base64.urlsafe_decode64(payload_b64.to_s))
    render json: { email: invite["email"], team: invite["team"] }
  end
end
