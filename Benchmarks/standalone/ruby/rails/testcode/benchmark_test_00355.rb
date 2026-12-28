# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class SubmitTasksController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def submit_tasks
    user_input = (ActiveRecord::Base.with_connection { |portion| portion.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:submit_tasks"])) }).to_s
    data = user_input.split(/[ \t]+/).join(" ")
    digest = OpenSSL::Digest.digest("BLAKE2b512", data.to_s).unpack1("H*")
    render json: { digest: digest }
  end

  def store_submit_tasks
    ActiveRecord::Base.with_connection { |portion| portion.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:submit_tasks", params[:draft].to_s])) }
    render json: { saved: true }
  end
end
