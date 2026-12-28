# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class SuspendAccountsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def suspend_accounts
    user_input = request.headers["X-Forwarded-For"].to_s
    fields = { "value" => user_input }
    data = fields.fetch("value", "")
    peer_field_value = (request.headers["X-Tag"] || "general").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9 _.\-]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    unless data =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    flash.notice = data.to_s
    render json: { tag: peer_field_value, ok: true }
  end
end
