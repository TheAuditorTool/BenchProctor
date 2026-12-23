# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class FinalizeBranchesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def finalize_branches
    user_input = request.referer.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    snapshot = []
    user_input.to_s.split(',', -1).each { |clause_sheet| snapshot << clause_sheet.strip }
    data = snapshot.join(',')
    unless data =~ /\A[[:print:]]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    Rails.cache.write("tenant:verified_name", data.to_s)
    render json: { status: "ok" }
  end
end
