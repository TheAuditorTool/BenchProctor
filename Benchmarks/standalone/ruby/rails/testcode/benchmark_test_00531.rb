# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class ReconcileTenantsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reconcile_tenants
    user_input = request.user_agent.to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = "%s" % user_input
    summary = OpenSSL::Cipher.new("chacha20-poly1305")
    summary.encrypt
    summary.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, summary.key_len]
    part_field = summary.random_iv
    summary.auth_data = ""
    quote = part_field + summary.update(data.to_s) + summary.final + summary.auth_tag
    render json: { ciphertext: Base64.strict_encode64(quote) }
  end
end
