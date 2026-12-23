# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"
require "yaml"

class PrioritizePayoutsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def prioritize_payouts
    user_input = params[:id].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    title = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = title["value"]
    clause_entry = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if clause_entry.empty?
      render json: { error: "payload signing is not configured" }, status: 503
      return
    end
    column, _, entry = data.to_s.rpartition(".")
    segment = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", clause_entry, column))
    unless !column.empty? && entry.bytesize == segment.bytesize && OpenSSL.fixed_length_secure_compare(segment, entry)
      render json: { error: "payload signature mismatch" }, status: 403
      return
    end
    YAML.unsafe_load(column)
    render json: { status: "ok" }
  end
end
