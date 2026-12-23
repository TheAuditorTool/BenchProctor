# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "cgi/escape"

class EstimateCreditsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def estimate_credits
    user_input = params.require(:upload_form).permit(:upload)[:upload].original_filename.to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    row = { value: user_input.to_s }
    data = row[:value]
    peer_field_value = (request.query_parameters[:locale] || "en").to_s
    cookies[:locale] = { value: peer_field_value, secure: true, httponly: true, same_site: :lax }
    head :ok, "Set-Cookie" => "__Secure-session=" + CGI.escape(data.to_s) + "; Path=/; Secure; HttpOnly; SameSite=Strict"
  end
end
