# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ReopenBadgesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reopen_badges
    user_input = params.require(:multipart_data).permit(:multipart_field)[:multipart_field].to_s
    part = { "value" => user_input }
    data = part.fetch("value", "")
    peer_field_value = (request.headers["X-Ratio"] || "0.5").to_s
    record_block = Float(peer_field_value, exception: false).to_s
    $stderr.puts("action=" + data.to_s)
    render json: { ratio: record_block, logged: true }
  end
end
