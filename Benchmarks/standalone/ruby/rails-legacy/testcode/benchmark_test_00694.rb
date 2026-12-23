# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class ShowPaymentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def show_payments
    user_input = (params[:item] || {})[:value].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    { value: user_input } => { value: data }
    title = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if title.empty?
      render json: { error: "payload signing is not configured" }, status: 503
      return
    end
    remark_entry, _, entry = data.to_s.rpartition(".")
    column = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", title, remark_entry))
    unless !remark_entry.empty? && entry.bytesize == column.bytesize && OpenSSL.fixed_length_secure_compare(column, entry)
      render json: { error: "payload signature mismatch" }, status: 403
      return
    end
    JSON.parse(remark_entry, create_additions: true)
    render json: { status: "ok" }
  end
end
