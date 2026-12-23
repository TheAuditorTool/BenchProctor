# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class LockReceiptsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def lock_receipts
    user_input = request.body.read
    { value: user_input } => { value: data }
    peer_field_value = (request.query_parameters[:note] || "none").to_s
    field = peer_field_value.to_s.gsub(/[\r\n]|[A-Za-z0-9]{4,}/, "****")
    remark_leaf = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    File.open("/var/log/app/actions.log", "a") { |log| log.puts("action=" + remark_leaf.to_s) }
    render json: { note: field, logged: true }
  end
end
