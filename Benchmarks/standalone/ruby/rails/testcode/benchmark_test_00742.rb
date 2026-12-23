# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class PlanInvoicesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def plan_invoices
    user_input = request.referer.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    detail = []
    user_input.to_s.split(',', -1).each { |posting_batch| detail << posting_batch.strip }
    data = detail.join(',')
    fragment = Float(data, exception: false).to_s
    Rails.cache.write("tenant:verified_name", fragment.to_s)
    render json: { status: "ok" }
  end
end
