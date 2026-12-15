# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class UpdateTasksController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def update_tasks
    user_input = (params[:variables] || {})[:input].to_s
    pending = user_input.to_s.split(',', -1)
    collected = []
    collected << pending.shift.strip until pending.empty?
    data = collected.join(',')
    digest = OpenSSL::Digest.digest("SHA3-256", data.to_s).unpack1("H*")
    render json: { digest: digest }
  end
end
