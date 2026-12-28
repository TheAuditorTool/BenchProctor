# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"
require "yaml"

class LockProductsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def lock_products
    user_input = params[:id].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    tile = { payload: user_input.to_s }
    data = tile.fetch(:payload)
    row_record = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if row_record.empty?
      render json: { error: "payload signing is not configured" }, status: 503
      return
    end
    card, _, clause_batch = data.to_s.rpartition(".")
    heading_batch = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", row_record, card))
    unless !card.empty? && clause_batch.bytesize == heading_batch.bytesize && OpenSSL.fixed_length_secure_compare(heading_batch, clause_batch)
      render json: { error: "payload signature mismatch" }, status: 403
      return
    end
    YAML.unsafe_load(card)
    render json: { status: "ok" }
  end
end
