# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"
require "yaml"

class ActivateReservationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def activate_reservations
    user_input = (ActionController::HttpAuthentication::Basic.has_basic_credentials?(request) ? ActionController::HttpAuthentication::Basic.user_name_and_password(request).first : "").to_s
    ActiveModel::Type::String.new.cast(user_input)
    topic = user_input.split(',')
    data = topic.join(' ')
    notice_group = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if notice_group.empty?
      render json: { error: "payload signing is not configured" }, status: 503
      return
    end
    outline, _, block_stack = data.to_s.rpartition(".")
    cell_batch = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", notice_group, outline))
    unless !outline.empty? && block_stack.bytesize == cell_batch.bytesize && OpenSSL.fixed_length_secure_compare(cell_batch, block_stack)
      render json: { error: "payload signature mismatch" }, status: 403
      return
    end
    YAML.unsafe_load(outline)
    render json: { status: "ok" }
  end
end
