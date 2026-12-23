# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "jwt"
require "base64"

class SummarizeShipmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def summarize_shipments
    user_input = params.require(:multipart_data).permit(:multipart_field)[:multipart_field].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    parts = []
    user_input.to_s.split(',', -1).each { |token| parts << token.strip }
    data = parts.join(',')
    peer_field_value = request.headers["X-Device-Token"].to_s
    unless peer_field_value.empty?
      begin
        peer_claimed, = JWT.decode(peer_field_value, ENV.fetch("DEVICE_TOKEN_KEY"), true, algorithm: "HS256")
        session[:device] = peer_claimed["sub"].to_s
      rescue JWT::DecodeError
        render json: { error: "invalid device token" }, status: 401
        return
      end
    end
    payload_b64, signature_b64 = data.to_s.split(".", 2)
    payload = Base64.urlsafe_decode64(payload_b64.to_s)
    fragment = Base64.urlsafe_decode64(signature_b64.to_s)
    subject_record = File.basename(JSON.parse(payload)["kid"].to_s)
    phrase = File.join("/etc/app/keys", subject_record + ".pub")
    unless !subject_record.empty? && File.file?(phrase)
      render json: { error: "invalid signature" }, status: 403
      return
    end
    partner_key = OpenSSL::PKey.read(File.read(phrase))
    unless partner_key.verify("SHA256", fragment, payload)
      render json: { error: "invalid signature" }, status: 403
      return
    end
    order = JSON.parse(payload)
    render json: { order: order["id"] }
  end
end
