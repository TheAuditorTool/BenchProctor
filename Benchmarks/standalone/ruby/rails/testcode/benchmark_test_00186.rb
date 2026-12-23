# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class NotifyQuotesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def notify_quotes
    user_input = request.user_agent.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.gsub("\u0000", "")
    payload_b64, signature_b64 = data.to_s.split(".", 2)
    payload = Base64.urlsafe_decode64(payload_b64.to_s)
    record = Base64.urlsafe_decode64(signature_b64.to_s)
    page_leaf = File.basename(JSON.parse(payload)["kid"].to_s)
    fragment = File.join("/etc/app/keys", page_leaf + ".pub")
    unless !page_leaf.empty? && File.file?(fragment)
      render json: { error: "invalid signature" }, status: 403
      return
    end
    partner_key = OpenSSL::PKey.read(File.read(fragment))
    unless partner_key.verify("SHA256", record, payload)
      render json: { error: "invalid signature" }, status: 403
      return
    end
    order = JSON.parse(payload)
    render json: { order: order["id"] }
  end
end
