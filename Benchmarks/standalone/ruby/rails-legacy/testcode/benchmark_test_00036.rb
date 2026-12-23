# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class ShowDepositsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def show_deposits
    user_input = params[:id].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    { value: user_input } => { value: data }
    column = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if column.empty?
      render json: { error: "payload signing is not configured" }, status: 503
      return
    end
    detail_record, _, fragment = data.to_s.rpartition(".")
    entry = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", column, detail_record))
    unless !detail_record.empty? && fragment.bytesize == entry.bytesize && OpenSSL.fixed_length_secure_compare(entry, fragment)
      render json: { error: "payload signature mismatch" }, status: 403
      return
    end
    Marshal.load(detail_record)
    render json: { status: "ok" }
  end
end
