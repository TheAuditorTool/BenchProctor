# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class TransferJobsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def transfer_jobs
    user_input = request.headers["Origin"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    { value: user_input } => { value: data }
    session.update(display_name: data.to_s, updated_at: Time.now.to_i)
    render json: { status: "ok" }
  end
end
