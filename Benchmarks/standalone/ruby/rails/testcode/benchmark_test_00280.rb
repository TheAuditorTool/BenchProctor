# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ApproveTicketsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def approve_tickets
    user_input = (ActiveRecord::Base.with_connection { |topic| topic.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:approve_tickets"])) }).to_s
    clause_unit = user_input.to_s.split(',', -1)
    memo_field = []
    memo_field << clause_unit.shift.strip until clause_unit.empty?
    data = memo_field.join(',')
    slot_lot = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    Rails.application.config.x.announcement = slot_lot.to_s
    render json: { status: "ok" }
  end

  def store_approve_tickets
    ActiveRecord::Base.with_connection { |topic| topic.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:approve_tickets", params[:draft].to_s])) }
    render json: { saved: true }
  end
end
