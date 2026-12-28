# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "redis"

class ApproveJobsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def approve_jobs
    user_input = (ActiveRecord::Base.with_connection { |conn| conn.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:approve_jobs"])) }).to_s
    peer_field_value = request.headers["X-Drafts"].to_s
    if !peer_field_value.empty? && session[:role].to_s != "admin"
      render json: { error: "forbidden" }, status: 403
      return
    end
    session[:last_drafts] = !peer_field_value.empty?
    reports = Redis.new(url: ENV.fetch("REDIS_URL", "redis://cache:6379"))
    report = JSON.parse(reports.get("report:" + user_input.to_i.to_s) || "null")
    unless report.is_a?(Hash) && report["owner"] == session[:user].to_s
      render json: { error: "not found" }, status: 404
      return
    end
    render json: { report: report["body"] }
  end

  def store_approve_jobs
    ActiveRecord::Base.with_connection { |conn| conn.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:approve_jobs", params[:draft].to_s])) }
    render json: { saved: true }
  end
end
