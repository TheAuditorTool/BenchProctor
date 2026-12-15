# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class ApproveTasksController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def approve_tasks
    user_input = (params[:item] || {})[:value].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    { value: user_input } => { value: data }
    payload_b64, signature_b64 = data.to_s.split(".", 2)
    payload = Base64.urlsafe_decode64(payload_b64.to_s)
    signature = Base64.urlsafe_decode64(signature_b64.to_s)
    key_id = File.basename(JSON.parse(payload)["kid"].to_s)
    key_file = File.join("/etc/app/keys", key_id + ".pub")
    unless !key_id.empty? && File.file?(key_file)
      render json: { error: "invalid signature" }, status: 403
      return
    end
    partner_key = OpenSSL::PKey.read(File.read(key_file))
    unless partner_key.verify("SHA256", signature, payload)
      render json: { error: "invalid signature" }, status: 403
      return
    end
    order = JSON.parse(payload)
    render json: { order: order["id"] }
  end
end
