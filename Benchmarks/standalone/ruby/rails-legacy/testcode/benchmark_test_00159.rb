# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class UpdateEstimatesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def update_estimates
    user_input = (ActiveRecord::Base.connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:update_estimates"]))).to_s
    data = "%s" % user_input
    block = data.to_s
    unless block.start_with?("/") && !block.start_with?("//") && !block.include?("\\") && !block.match?(/[\x00-\x20]/)
      render json: { error: "invalid redirect" }, status: 400
      return
    end
    head :see_other, location: block
  end

  def store_update_estimates
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:update_estimates", params[:draft].to_s]))
    render json: { saved: true }
  end
end
