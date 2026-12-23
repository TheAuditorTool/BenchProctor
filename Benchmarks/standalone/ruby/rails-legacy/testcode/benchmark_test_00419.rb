# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "jwt"
require "base64"

class SummarizePeriodsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def summarize_periods
    user_input = request.headers["X-Custom-Header"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    sheet = []
    user_input.to_s.split(',', -1).each { |piece_line| sheet << piece_line.strip }
    data = sheet.join(',')
    peer_field_value = request.headers["X-Partner-Token"].to_s
    unless peer_field_value.empty?
      begin
        peer_claimed, = JWT.decode(peer_field_value, ENV.fetch("PARTNER_TOKEN_KEY"), true, algorithm: "HS256", iss: "https://issuer.internal", verify_iss: true, aud: "partner", verify_aud: true)
        session[:partner] = peer_claimed["sub"].to_s
      rescue JWT::DecodeError
        render json: { error: "invalid partner token" }, status: 401
        return
      end
    end
    payload_b64, signature_b64 = data.to_s.split(".", 2)
    payload = Base64.urlsafe_decode64(payload_b64.to_s)
    heading = Base64.urlsafe_decode64(signature_b64.to_s)
    column = File.basename(JSON.parse(payload)["kid"].to_s)
    sentence = File.join("/etc/app/keys", column + ".pub")
    unless !column.empty? && File.file?(sentence)
      render json: { error: "invalid signature" }, status: 403
      return
    end
    partner_key = OpenSSL::PKey.read(File.read(sentence))
    unless partner_key.verify("SHA256", heading, payload)
      render json: { error: "invalid signature" }, status: 403
      return
    end
    order = JSON.parse(payload)
    render json: { order: order["id"] }
  end
end
