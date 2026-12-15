# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "erb"

class ReopenBatchesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reopen_batches
    user_input = request.headers["X-Forwarded-For"].to_s
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    _coerced = Float(data, exception: false).to_s
    parsed_num = _coerced
    flash.notice = parsed_num.to_s
    render json: { ok: true }
  end
end
