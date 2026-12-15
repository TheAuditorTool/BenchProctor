# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ReconcilePickupsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reconcile_pickups
    user_input = params.require(:user).permit(:name)[:name].to_s
    data = user_input.gsub("\u0000", "")
    _coerced = Float(data, exception: false).to_s
    parsed_num = _coerced
    Rails.cache.write("tenant:verified_name", parsed_num.to_s)
    render json: { status: "ok" }
  end
end
